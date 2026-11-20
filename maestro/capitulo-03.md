# Capítulo 3: Operadores Espectrales de Dilación y Diagonalización de Mellin

## 3.1 El Operador Multiplicativo en el Dominio Dual
Sobre el espacio de Hilbert $\mathcal{K} = L^2(\mathbb{R}, d\gamma)$ provisto de la medida de Lebesgue estándar $d\gamma$, definimos el operador multiplicativo no acotado $M_\gamma: \mathcal{D}(M_\gamma) \subset \mathcal{K} \to \mathcal{K}$ mediante la regla de asignación:
$$(M_\gamma \psi)(\gamma) := \gamma \psi(\gamma),$$
donde el dominio denso $\mathcal{D}(M_\gamma)$ se especifica de forma rigurosa como:
$$\mathcal{D}(M_\gamma) = \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \int_{-\infty}^\infty \gamma^2 |\psi(\gamma)|^2 \, d\gamma < \infty \right\}.$$

---

## 3.2 Diagonalización Espectral del Generador Infinitesimal
En la variedad $J = (0, \infty)$ con espacio de Hilbert $L^2(J, dx)$, consideramos el operador diferencial minimal de dilación $A_0: C_c^\infty(J) \to L^2(J, dx)$ definido explícitamente por:
$$A_0 \varphi(x) := -i \left( x \frac{d\varphi}{dx}(x) + \frac{1}{2} \varphi(x) \right), \quad \varphi \in C_c^\infty(J).$$

### Teorema 3.1 (Diagonalización de Mellin y Autoadjunticidad)
El operador $A_0$ es simétrico en $L^2(J, dx)$ y admite una única extensión autoadjunta $A = \overline{A_0}$. Además, $A$ es unitariamente equivalente a $M_\gamma$ mediante la transformada de Mellin ponderada $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ definida en el Teorema 2.3; es decir, $\mathcal{M}_{1/2} A \mathcal{M}_{1/2}^* = M_\gamma$. En consecuencia, el espectro de $A$ es puramente continuo y coincide con $\sigma(A) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Aplicando la transformación unitaria $W: L^2(J, dx) \to L^2(\mathbb{R}, dt)$ del Teorema 2.1, denotamos $h(t) = (W\varphi)(t) = e^{t/2} \varphi(e^t) \in C_c^\infty(\mathbb{R})$. Derivando $h(t)$ respecto a $t$:
$$\frac{dh}{dt}(t) = \frac{1}{2} e^{t/2} \varphi(e^t) + e^{3t/2} \varphi'(e^t) = e^{t/2} \left( e^t \varphi'(e^t) + \frac{1}{2} \varphi(e^t) \right).$$
Multiplicando por $-i$, obtenemos la identidad funcional exacta:
$$-i \frac{dh}{dt}(t) = W (A_0 \varphi)(t).$$
Por lo tanto, $W A_0 W^{-1} = -i \frac{d}{dt}$ actuando sobre el dominio denso $C_c^\infty(\mathbb{R})$.

Aplicando ahora la transformada de Fourier unitaria $\mathcal{F}: L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, d\gamma)$, para $h \in C_c^\infty(\mathbb{R})$ se verifica:
$$\mathcal{F}\left( -i \frac{dh}{dt} \right)(\gamma) = \frac{-i}{\sqrt{2\pi}} \int_{-\infty}^\infty \frac{dh}{dt}(t) e^{i \gamma t} \, dt.$$
Mediante integración por partes en $\mathbb{R}$, al tener $h$ soporte compacto, el término de frontera se anula y obtenemos:
$$\mathcal{F}\left( -i \frac{dh}{dt} \right)(\gamma) = \frac{-i}{\sqrt{2\pi}} \left( -i\gamma \int_{-\infty}^\infty h(t) e^{i \gamma t} \, dt \right) = \gamma (\mathcal{F} h)(\gamma) = (M_\gamma \mathcal{F} h)(\gamma).$$

Dado que $\mathcal{M}_{1/2} = \mathcal{F} \circ W$, deducimos que para todo $\varphi \in C_c^\infty(J)$:
$$\mathcal{M}_{1/2} A_0 \varphi = M_\gamma \mathcal{M}_{1/2} \varphi.$$
Dado que $M_\gamma$ con dominio $\mathcal{D}(M_\gamma)$ es autoadjunto en $L^2(\mathbb{R}, d\gamma)$ y $\mathcal{M}_{1/2}$ es unitario, el operador clausura $A = \mathcal{M}_{1/2}^* M_\gamma \mathcal{M}_{1/2}$ es autoadjunto en $\mathcal{D}(A) = \mathcal{M}_{1/2}^* \mathcal{D}(M_\gamma)$. Su espectro coincide con el rango esencial de la función multiplicativa real $\gamma$, concluyendo que $\sigma(A) = \mathbb{R}$. ◼