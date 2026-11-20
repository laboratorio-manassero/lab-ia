# Capítulo 3: Generador Infinitesimal de Dilataciones y Autoadjunticidad

## 3.1 El Operador de Escala sobre la Semirrecta
En el espacio de Hilbert $\mathcal{H}_0 = L^2((0, \infty), dx)$ introducido en los Capítulos 1 y 2, consideramos la acción del grupo uniparamétrico de dilataciones $(V_\tau f)(x) = e^{\tau/2} f(e^\tau x)$ para $\tau \in \mathbb{R}$. El generador infinitesimal simétrico asociado a este flujo hiperbólico se formaliza mediante la siguiente estructura operatorial.

### Definición 3.1 (Operador de Dilatación Formal)
Definimos el operador diferencial de primer orden $A_0: \mathcal{D}(A_0) \subset L^2((0, \infty), dx) \to L^2((0, \infty), dx)$ con dominio inicial $\mathcal{D}(A_0) = C_c^\infty(0, \infty)$ mediante la expresión formal:
$$(A_0 \varphi)(x) := -\frac{i}{2} \left( x \frac{d\varphi}{dx}(x) + \frac{d}{dx}(x \varphi(x)) \right) = -i x \frac{d\varphi}{dx}(x) - \frac{i}{2} \varphi(x).$$

---

### Teorema 3.1 (Esencial Autoadjunticidad y Diagonalización Espectral)
El operador $A_0$ es simétrico en $L^2((0, \infty), dx)$, su clausura $A = \overline{A_0}$ es un operador autoadjunto con dominio:
$$\mathcal{D}(A) = \left\{ \varphi \in L^2((0, \infty), dx) \;\middle|\; x \frac{d\varphi}{dx} \in L^2((0, \infty), dx) \right\},$$
y es unitariamente equivalente al operador de multiplicación por la variable real $\gamma$ en $L^2(\mathbb{R}, d\gamma)$ bajo la transformada de Mellin $\mathcal{M}_{1/2}$.

#### Demostración
Sean $\varphi, \psi \in C_c^\infty(0, \infty)$. Aplicando integración por partes:
$$\langle A_0 \varphi, \psi \rangle = \int_0^\infty \left( -i x \varphi'(x) - \frac{i}{2} \varphi(x) \right) \overline{\psi(x)} \, dx = -i \int_0^\infty x \varphi'(x) \overline{\psi(x)} \, dx - \frac{i}{2} \langle \varphi, \psi \rangle.$$
Puesto que $\varphi$ y $\psi$ tienen soporte compacto en $(0, \infty)$, los términos de frontera se anulan:
$$-i \int_0^\infty x \varphi'(x) \overline{\psi(x)} \, dx = i \int_0^\infty \varphi(x) \overline{(x \psi'(x) + \psi(x))} \, dx = \int_0^\infty \varphi(x) \overline{\left( -i x \psi'(x) - i \psi(x) \right)} \, dx.$$
Sumando el término $-\frac{i}{2}\langle \varphi, \psi \rangle$, se concluye que $\langle A_0 \varphi, \psi \rangle = \langle \varphi, A_0 \psi \rangle$. Por tanto, $A_0$ es simétrico.

Evaluamos ahora la acción de $\mathcal{M}_{1/2} = \mathcal{F} \circ W$ sobre $A_0 \varphi$. Para $\gamma \in \mathbb{R}$:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x \varphi'(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i\gamma} \, dx.$$
Integrando por partes el término con $\varphi'(x)$:
$$-i \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i\gamma} \, dx = i \left( \frac{1}{2} + i\gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i\gamma} \, dx = \left( -\gamma + \frac{i}{2} \right) \sqrt{2\pi} (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Restando $\frac{i}{2} \sqrt{2\pi} (\mathcal{M}_{1/2} \varphi)(\gamma)$, obtenemos de forma exacta:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = -\gamma (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Dado que $\mathcal{M}_{1/2}$ es un isomorfismo unitario y el operador de multiplicación por la variable real $-\gamma$ es autoadjunto sobre $\mathcal{D}(M_\gamma) = \{ g \in L^2(\mathbb{R}) \mid \gamma g(\gamma) \in L^2(\mathbb{R}) \}$, la clausura $A = \overline{A_0} = \mathcal{M}_{1/2}^* M_{-\gamma} \mathcal{M}_{1/2}$ es autoadjunta y su espectro es puramente continuo: $\sigma(A) = \mathbb{R}$.

Con este resultado queda formalizada la autoadjunticidad del generador de escala sin requerir extensiones arbitrarias. ◼