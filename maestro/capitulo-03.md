# Capítulo 3: Representación Espectral del Operador de Dilatación y la Recta Crítica

## 3.1 Operador Espectral de Dilatación Invariante
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, derivado en los capítulos anteriores, introducimos el generador infinitesimal de dilataciones $A_0$.

### Definición 3.1 (Operador Generatorial de Dilatación)
El operador de dilatación $A_0: \mathcal{D}(A_0) \subset L^2(J, dx) \to L^2(J, dx)$ con dominio denso $\mathcal{D}(A_0) = C_c^\infty(J)$ se define formalmente como:
$$A_0 \varphi(x) := -i x \frac{d\varphi}{dx}(x) - \frac{i}{2} \varphi(x), \quad \varphi \in C_c^\infty(J).$$

---

## 3.2 Diagonalización y Autoadjunticidad Espectral
Analizamos la estructura espectral del operador $A_0$ mediante la acción de la transformada de Mellin en la recta crítica.

### Teorema 3.1 (Autoadjunticidad y Equivalencia Unitaria)
El operador $A_0$ admite una única extensión autoadjunta $A = \overline{A_0}$ en $L^2(J, dx)$. Bajo el isomorfismo unitario de Mellin $\mathcal{M}_{1/2} = \mathcal{F} \circ W$, el operador $A$ es unitariamente equivalente al operador de multiplicación $M_\gamma$ en $L^2(\mathbb{R}, d\gamma)$, definido por $(M_\gamma h)(\gamma) = \gamma h(\gamma)$ con dominio $\mathcal{D}(M_\gamma) = \{ h \in L^2(\mathbb{R}, d\gamma) \mid \gamma h(\gamma) \in L^2(\mathbb{R}, d\gamma) \}$. En consecuencia, el espectro de $A$ es puramente continuo y satisface $\sigma(A) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$ y sea $h = W\varphi \in C_c^\infty(\mathbb{R})$, donde $W: L^2(J, dx) \to L^2(\mathbb{R}, dt)$ es el isomorfismo logarítmico ponderado $(W\varphi)(t) = e^{t/2}\varphi(e^t)$. Evaluando la acción del operador transformado $W A_0 W^{-1}$ sobre $h$:
$$(W A_0 W^{-1} h)(t) = e^{t/2} \left( -i e^t \frac{d}{dx}\left( x^{-1/2} h(\ln x) \right)\right)_{x=e^t} - \frac{i}{2} h(t).$$
Calculando la derivada explícita mediante la regla de la cadena:
$$\frac{d}{dx}\left( x^{-1/2} h(\ln x) \right) = -\frac{1}{2} x^{-3/2} h(\ln x) + x^{-3/2} h'(\ln x).$$
Sustituyendo $x = e^t$:
$$(W A_0 W^{-1} h)(t) = e^{t/2} \left( -i e^t e^{-3t/2} \left[ h'(t) - \frac{1}{2} h(t) \right] \right) - \frac{i}{2} h(t) = -i h'(t).$$
Así, $W A_0 W^{-1} = -i \frac{d}{dt}$ sobre $C_c^\infty(\mathbb{R})$.

Aplicando la transformada de Fourier unitaria $\mathcal{F}: L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, d\gamma)$, por las propiedades operacionales del cálculo de Fourier:
$$\mathcal{F}\left( -i \frac{dh}{dt} \right)(\gamma) = \gamma (\mathcal{F} h)(\gamma).$$
Dado que $\mathcal{M}_{1/2} = \mathcal{F} \circ W$ es una isometría unitaria de $L^2(J, dx)$ sobre $L^2(\mathbb{R}, d\gamma)$ por el Teorema 2.3, se deduce la identidad operatorial $\mathcal{M}_{1/2} A_0 \mathcal{M}_{1/2}^* = M_\gamma|_{C_c^\infty(\mathbb{R})}$. Puesto que el operador de multiplicación $M_\gamma$ es esencialmente autoadjunto en $C_c^\infty(\mathbb{R})$ con clausura autoadjunta $M_\gamma$, su conjugado unitario $A = \mathcal{M}_{1/2}^* M_\gamma \mathcal{M}_{1/2}$ es autoadjunto en $L^2(J, dx)$ con espectro puramente continuo $\sigma(A) = \operatorname{im}(\gamma) = \mathbb{R}$. ◼