# Capítulo 3: El Generador Infinitesimal de Dilaciones y su Diagonalización Espectral

## 3.1 El Operador de Dilación Infinitesimal
En el espacio de Hilbert separativo $\mathcal{H}_0 = L^2(J, dx)$ sobre el intervalo $J = (0, \infty)$, consideramos el grupo uniparamétrico de transformaciones unitarias de dilación $\{U_\tau\}_{\tau \in \mathbb{R}}$, definido para cada $\tau \in \mathbb{R}$ y $\varphi \in L^2(J, dx)$ por la expresión:
$$(U_\tau \varphi)(x) := e^{\tau/2} \varphi(e^\tau x), \quad x \in J.$$

### Definición 3.1 (Generador Infinitesimal de Dilaciones)
El generador infinitesimal del grupo de dilaciones $\{U_\tau\}_{\tau \in \mathbb{R}}$, denotado por $A_0: \mathcal{D}(A_0) \subset L^2(J, dx) \to L^2(J, dx)$ con dominio denso $\mathcal{D}(A_0) = C_c^\infty(J)$, se define como el operador diferencial lineal:
$$A_0 \varphi(x) := -i \left( x \frac{d\varphi}{dx}(x) + \frac{1}{2} \varphi(x) \right), \quad \varphi \in C_c^\infty(J).$$
La clausura de $A_0$ en el espacio $L^2(J, dx)$ se denota por $A = \overline{A_0}$, cuyo dominio gráfico es $\mathcal{D}(A) = \{ \varphi \in L^2(J, dx) \mid A \varphi \in L^2(J, dx) \}$.

---

## 3.2 Diagonalización Espectral por la Transformada de Mellin

### Teorema 3.1 (Autoadjunticidad y Espectro Puramente Continuo de A)
El operador $A = \overline{A_0}$ es autoadjunto en $L^2(J, dx)$. Bajo la transformada de Mellin ponderada $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$, el operador $A$ es unitariamente equivalente al operador de multiplicación por la coordenada real $M_\gamma$, definido por $(M_\gamma f)(\gamma) = \gamma f(\gamma)$ con dominio $\mathcal{D}(M_\gamma) = \{ f \in L^2(\mathbb{R}, d\gamma) \mid \gamma f(\gamma) \in L^2(\mathbb{R}, d\gamma) \}$. Se cumple la identidad de conjugación unitaria:
$$\mathcal{M}_{1/2} A \mathcal{M}_{1/2}^* = M_\gamma.$$
En consecuencia, el espectro del operador $A$ es puramente continuo y viene dado por $\sigma(A) = \sigma_c(A) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$ y denotemos $f = \mathcal{M}_{1/2} \varphi \in \mathcal{S}(\mathbb{R})$. Evaluando la transformada de Mellin sobre la acción del operador $A_0 \varphi$:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x \frac{d\varphi}{dx}(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Aplicando integración por partes al término diferencial $x \frac{d\varphi}{dx}(x)$:
$$\int_0^\infty x \frac{d\varphi}{dx}(x) x^{-\frac{1}{2} + i \gamma} \, dx = \int_0^\infty \frac{d\varphi}{dx}(x) x^{\frac{1}{2} + i \gamma} \, dx = -\left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Sustituyendo esta igualdad en la integral de $(\mathcal{M}_{1/2} A_0 \varphi)(\gamma)$, los términos constantes se cancelan exactamente:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = -i \left[ -\left( \frac{1}{2} + i \gamma \right) + \frac{1}{2} \right] (\mathcal{M}_{1/2} \varphi)(\gamma) = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma) = (M_\gamma f)(\gamma).$$
Así, $\mathcal{M}_{1/2} A_0 \mathcal{M}_{1/2}^* = M_\gamma \vert_{\mathcal{S}(\mathbb{R})}$. Puesto que $M_\gamma$ es autoadjunto sobre $\mathcal{D}(M_\gamma)$ y la clase de Schwartz $\mathcal{S}(\mathbb{R})$ es un núcleo esencial para $M_\gamma$, la clausura satisface $\mathcal{M}_{1/2} A \mathcal{M}_{1/2}^* = M_\gamma$. Dado que $\mathcal{M}_{1/2}$ es unitario por el Teorema 2.3, $A$ es autoadjunto con espectro continuo $\sigma(A) = \sigma(M_\gamma) = \mathbb{R}$. ◼